from __future__ import annotations

import json
from collections.abc import Iterator


def iter_sse_events(events: list[dict[str, object]]) -> Iterator[str]:
    for event in events:
        event_type = str(event["type"])
        payload = json.dumps(event["data"])
        yield f"event: {event_type}\n"
        yield f"data: {payload}\n\n"
