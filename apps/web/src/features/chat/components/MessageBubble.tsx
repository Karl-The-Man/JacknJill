import type { MessageBlock } from "@/src/domain/conversation/types";
import { cx } from "@/src/lib/cx";

function MessageBlocks({ blocks }: { blocks: MessageBlock[] }) {
  return (
    <div className="message-stack">
      {blocks.map((block, index) => {
        if (block.type === "bullet_list") {
          return (
            <ul key={index} className="chat-bullet-list">
              {block.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          );
        }

        return <p key={index}>{block.text}</p>;
      })}
    </div>
  );
}

export function MessageBubble({
  align,
  blocks,
  compact = false
}: {
  align: "left" | "right";
  blocks: MessageBlock[];
  compact?: boolean;
}) {
  return (
    <div className={cx("chat-row", align === "right" && "chat-row-right")}>
      <div
        className={cx(
          "message-bubble",
          align === "right" ? "message-user" : "message-assistant",
          compact && "message-compact"
        )}
      >
        <MessageBlocks blocks={blocks} />
      </div>
    </div>
  );
}
