import { Skeleton } from "tavix";

export default function SkeletonComponent() {
  return (
    <section className="flex flex-col gap-2">
      <div className="flex flex-row items-center gap-2">
        <Skeleton variant="avatar" />
        <div className="flex flex-col gap-1 w-full">
          <Skeleton variant="title" width="40%" />
          <Skeleton variant="text" />
        </div>
      </div>
      <Skeleton variant="thumbnail" />
      <Skeleton width="200px" height="20px" radius="4px" />
    </section>
  );
}
