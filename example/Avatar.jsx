import { Avatar, Icon } from "tavix";

export default function AvatarComponent() {
  return (
    <section className="flex gap-4 items-center">
      {/* Individual Avatars */}
      <div className="flex items-center gap-6">
        <div className="flex flex-col items-center gap-2">
          <Avatar size="xs" status="online">
            <img src="/tavix/images/user-avatar.jpg" alt="John Doe" />
          </Avatar>
          <span className="text-xs text-muted-foreground">xs</span>
        </div>
        <div className="flex flex-col items-center gap-2">
          <Avatar size="sm" status="online">
            <img src="/tavix/images/user-avatar.jpg" alt="John Doe" />
          </Avatar>
          <span className="text-xs text-muted-foreground">sm</span>
        </div>
        <div className="flex flex-col items-center gap-2">
          <Avatar size="md" status="online">
            AB
          </Avatar>
          <span className="text-xs text-muted-foreground">md</span>
        </div>
        <div className="flex flex-col items-center gap-2">
          <Avatar size="lg" status="busy">
            <Icon name="menu" />
          </Avatar>
          <span className="text-xs text-muted-foreground">lg</span>
        </div>
        <div className="flex flex-col items-center gap-2">
          <Avatar size="xl" status="offline" />
          <span className="text-xs text-muted-foreground">xl</span>
        </div>
      </div>

      {/* Grouped Avatars */}
      <div className="flex flex-col items-center gap-2">
        <div className="flex -space-x-2">
          <Avatar size="lg" status="online">
            <img src="/tavix/images/user-avatar.jpg" alt="User 1" />
          </Avatar>
          <Avatar size="lg" status="online">
            JD
          </Avatar>
          <Avatar size="lg" status="busy">
            SA
          </Avatar>
          <Avatar size="lg" status="offline">
            MK
          </Avatar>
        </div>
        <span className="text-xs text-center">Grouped</span>
      </div>
    </section>
  );
}
