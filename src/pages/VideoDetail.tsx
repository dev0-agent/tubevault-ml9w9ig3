import { useParams } from "react-router-dom";

export default function VideoDetail() {
  const { id } = useParams<{ id: string }>();

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold">Video Detail</h1>
      <p className="text-muted-foreground">Viewing video with ID: {id}</p>
    </div>
  );
}
