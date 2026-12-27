"""Exercise the broker lesson's exact DLQ example with local producer fakes."""
import json
import logging
import sys


logging.disable(logging.CRITICAL)
namespace = {}
exec(compile(sys.stdin.read(), "lesson-dlq", "exec"), namespace)
process = namespace["process_with_dlq"]
RecordProcessingError = namespace["RecordProcessingError"]


class Producer:
    def __init__(self, mode):
        self.mode = mode
        self.records = []

    def produce(self, **kwargs):
        if self.mode == "enqueue_failure":
            raise BufferError("queue full")
        self.records.append(kwargs)

    def flush(self, timeout):
        assert timeout == 10
        if self.mode == "timeout":
            return 1
        if self.mode == "missing_callback":
            return 0
        error = "delivery failed" if self.mode == "delivery_failure" else None
        self.records[-1]["on_delivery"](error, object())
        return 0


event = {"event_id": "e1", "partition_key": "order-1"}


def bad_record(_):
    raise RecordProcessingError("invalid")


producer = Producer("success")
process(event, lambda _: None, producer, "orders.dlq", "orders", 2, 17)
assert producer.records == []

producer = Producer("success")
process(event, bad_record, producer, "orders.dlq", "orders", 2, 17)
payload = json.loads(producer.records[0]["value"])
assert (payload["source_topic"], payload["source_partition"], payload["source_offset"]) == ("orders", 2, 17)
assert payload["retry_count"] == 3 and payload["failed_at"].endswith("+00:00")

for mode in ("timeout", "missing_callback", "delivery_failure", "enqueue_failure"):
    try:
        process(event, bad_record, Producer(mode), "orders.dlq", "orders", 2, 17)
        raise AssertionError(f"{mode} did not fail")
    except (RuntimeError, BufferError):
        pass

producer = Producer("success")
try:
    process(event, lambda _: 1 / 0, producer, "orders.dlq", "orders", 2, 17)
    raise AssertionError("Unexpected processing failure was swallowed")
except ZeroDivisionError:
    pass
assert not producer.records

print("DLQ tutorial: success, delivery failure, timeout and unexpected error checks passed")
