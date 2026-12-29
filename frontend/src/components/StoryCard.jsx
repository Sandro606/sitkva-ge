import { Clock, BookOpen, ExternalLink } from 'lucide-react';

export default function StoryCard({ story }) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-[#EADBC8] bg-white shadow-sm transition-all hover:-translate-y-1 hover:shadow-md">
      <div className={`h-32 w-full bg-gradient-to-br ${story.accent} p-5 flex items-end justify-between`}>
        <span className="rounded-full bg-white/90 px-3 py-1 text-xs font-bold text-[#2C2420] backdrop-blur-sm">
          {story.category}
        </span>
        <span className="rounded-full bg-[#2C2420]/80 px-2.5 py-1 text-xs font-semibold text-white">
          {story.level}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="mb-2 flex items-center justify-between gap-2">
          <span
            className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
              story.isCatalog
                ? 'bg-[#D1FAE5] text-[#2D6A4F]'
                : 'bg-[#FFE4D1] text-[#B84726]'
            }`}
          >
            {story.isCatalog ? 'ლიტერატურული კატალოგი' : 'AI / მომხმარებლის'}
          </span>
          {story.publicationInfo && (
            <span className="text-[11px] text-[#6B5E57]">{story.publicationInfo}</span>
          )}
        </div>

        <h3 className="text-lg font-bold text-[#2C2420] group-hover:text-[#D95D39] transition-colors">
          {story.title}
        </h3>
        <p className="mt-1 text-xs font-medium text-[#6B5E57]">ავტორი: {story.author}</p>
        <p className="mt-3 flex-1 text-sm leading-relaxed text-[#5A4E48]">
          {story.excerpt}
        </p>

        <div className="mt-5 flex items-center justify-between border-t border-[#F7EFE5] pt-4">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#6B5E57]">
            <Clock className="h-3.5 w-3.5 text-[#D95D39]" />
            {story.readingTime}
          </span>
          {story.sourceUrl ? (
            <a
              href={story.sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#F7EFE5] px-3.5 py-1.5 text-xs font-bold text-[#D95D39] transition-colors hover:bg-[#D95D39] hover:text-white"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              წყაროზე წაკითხვა
            </a>
          ) : (
            <span className="inline-flex items-center gap-1.5 rounded-xl bg-[#F7EFE5] px-3.5 py-1.5 text-xs font-bold text-[#D95D39]">
              <BookOpen className="h-3.5 w-3.5" />
              წაკითხვა
            </span>
          )}
        </div>
      </div>
    </article>
  );
}
