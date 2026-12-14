import Link from "next/link";
import PostsTable from "@/components/admin/PostsTable";
import { btn, PageHeader } from "@/components/admin/ui";
import { IconPlus } from "@/components/admin/icons";

export default function AdminPosts() {
  return (
    <>
      <PageHeader
        title="Blog Posts"
        desc="Create, edit and publish articles for your website."
        action={
          <Link href="/admin/posts/new" className={btn.primary}>
            <IconPlus width={16} height={16} /> New post
          </Link>
        }
      />
      <PostsTable />
    </>
  );
}