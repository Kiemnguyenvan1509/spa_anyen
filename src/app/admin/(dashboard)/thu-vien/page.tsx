import { PageTitle } from "@/components/admin/page-title";
import { requireStaff } from "@/lib/auth";
import { mediaUrl } from "@/lib/media";
import type { GalleryImage, GalleryVideo } from "@/lib/types";
import { GalleryAdmin } from "./gallery-admin";

export default async function AdminGalleryPage() {
  const { supabase } = await requireStaff();
  const [{ data: imgs }, { data: vids }] = await Promise.all([
    supabase.from("gallery_images").select("*").order("sort_order"),
    supabase.from("gallery_videos").select("*").order("sort_order"),
  ]);
  return (
    <>
      <PageTitle title="Thư viện" description="Ảnh không gian spa và video Reels hiển thị ở trang Thư viện và trang chủ." />
      <GalleryAdmin
        images={((imgs ?? []) as GalleryImage[]).map((i) => ({ id: i.id, url: mediaUrl(i.image_path)!, caption: i.caption, is_published: i.is_published }))}
        videos={((vids ?? []) as GalleryVideo[]).map((v) => ({ id: v.id, video_url: v.video_url, title: v.title, thumb: mediaUrl(v.thumbnail_path), is_published: v.is_published }))}
      />
    </>
  );
}
