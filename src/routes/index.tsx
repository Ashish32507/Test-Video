import { createFileRoute } from "@tanstack/react-router";
import { useState, useRef } from "react";
import { Upload, Play, Film } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "VideoVault — Upload & Watch" },
      {
        name: "description",
        content: "Upload your videos and watch them instantly along with a curated demo library.",
      },
    ],
  }),
  component: Index,
});

type VideoItem = {
  id: string;
  title: string;
  src: string;
  poster?: string;
  uploaded?: boolean;
};

const dummyVideos: VideoItem[] = [
  {
    id: "d1",
    title: "Big Buck Bunny",
    src: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
    poster:
      "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/images/BigBuckBunny.jpg",
  },
  {
    id: "d2",
    title: "Elephants Dream",
    src: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4",
    poster:
      "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/images/ElephantsDream.jpg",
  },
  {
    id: "d3",
    title: "For Bigger Blazes",
    src: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
    poster:
      "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/images/ForBiggerBlazes.jpg",
  },
  {
    id: "d4",
    title: "Sintel",
    src: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4",
    poster: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/images/Sintel.jpg",
  },
  {
    id: "d5",
    title: "Tears of Steel",
    src: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4",
    poster:
      "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/images/TearsOfSteel.jpg",
  },
  {
    id: "d6",
    title: "Subaru Outback On Street And Dirt",
    src: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/SubaruOutbackOnStreetAndDirt.mp4",
    poster:
      "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/images/SubaruOutbackOnStreetAndDirt.jpg",
  },
];

function Index() {
  const [uploaded, setUploaded] = useState<VideoItem[]>([]);
  const [current, setCurrent] = useState<VideoItem>(dummyVideos[0]);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFiles = (files: FileList | null) => {
    if (!files) return;
    const newItems: VideoItem[] = Array.from(files)
      .filter((f) => f.type.startsWith("video/"))
      .map((f) => ({
        id: `u-${Date.now()}-${f.name}`,
        title: f.name,
        src: URL.createObjectURL(f),
        uploaded: true,
      }));
    if (newItems.length) {
      setUploaded((prev) => [...newItems, ...prev]);
      setCurrent(newItems[0]);
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="border-b border-border">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-2">
            <Film className="h-6 w-6 text-primary" />
            <h1 className="text-lg font-semibold tracking-tight">VideoVault</h1>
          </div>
          <Button onClick={() => inputRef.current?.click()} size="sm">
            <Upload className="mr-2 h-4 w-4" />
            Upload
          </Button>
          <input
            ref={inputRef}
            type="file"
            accept="video/*"
            multiple
            className="hidden"
            onChange={(e) => handleFiles(e.target.files)}
          />
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6 py-8">
        <Card className="overflow-hidden">
          <div className="aspect-video w-full bg-black">
            <video
              key={current.id}
              src={current.src}
              poster={current.poster}
              controls
              className="h-full w-full"
            />
          </div>
          <div className="p-4">
            <h2 className="text-xl font-semibold">{current.title}</h2>
            {current.uploaded && <p className="text-sm text-muted-foreground">Your upload</p>}
          </div>
        </Card>

        <label
          onDragOver={(e) => e.preventDefault()}
          onDrop={(e) => {
            e.preventDefault();
            handleFiles(e.dataTransfer.files);
          }}
          className="mt-8 flex cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed border-border bg-muted/30 p-8 text-center transition hover:bg-muted/60"
        >
          <input
            type="file"
            accept="video/*"
            multiple
            className="hidden"
            onChange={(e) => handleFiles(e.target.files)}
          />
          <Upload className="mb-2 h-8 w-8 text-muted-foreground" />
          <p className="font-medium">Click or drag videos here to upload</p>
          <p className="text-sm text-muted-foreground">
            MP4, WebM, MOV — stored locally in your browser
          </p>
        </label>

        {uploaded.length > 0 && (
          <section className="mt-10">
            <h3 className="mb-4 text-lg font-semibold">Your Videos</h3>
            <VideoGrid items={uploaded} onSelect={setCurrent} currentId={current.id} />
          </section>
        )}
        {/* 
        <section className="mt-10">
          <h3 className="mb-4 text-lg font-semibold">Sample Library</h3>
          <VideoGrid items={dummyVideos} onSelect={setCurrent} currentId={current.id} />
        </section> */}
      </main>
    </div>
  );
}

function VideoGrid({
  items,
  onSelect,
  currentId,
}: {
  items: VideoItem[];
  onSelect: (v: VideoItem) => void;
  currentId: string;
}) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((v) => (
        <button
          key={v.id}
          onClick={() => onSelect(v)}
          className={`group overflow-hidden rounded-lg border bg-card text-left transition hover:shadow-md ${
            currentId === v.id ? "ring-2 ring-primary" : "border-border"
          }`}
        >
          <div className="relative flex aspect-video items-center justify-center bg-muted">
            {v.poster ? (
              <img src={v.poster} alt={v.title} className="h-full w-full object-cover" />
            ) : (
              <Film className="h-10 w-10 text-muted-foreground" />
            )}
            <div className="absolute inset-0 flex items-center justify-center bg-black/0 transition group-hover:bg-black/30">
              <Play className="h-10 w-10 text-white opacity-0 transition group-hover:opacity-100" />
            </div>
          </div>
          <div className="p-3">
            <p className="line-clamp-1 text-sm font-medium">{v.title}</p>
          </div>
        </button>
      ))}
    </div>
  );
}
