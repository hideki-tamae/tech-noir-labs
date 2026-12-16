
/* 旧サイトの技術ロゴ定義を引き継いだもの。濃色背景の上で表示する前提。 */
const techData: Record<string, { url?: string; svg?: React.ReactNode; invert?: boolean }> = {
  "Cursor": { url: "https://cdn.jsdelivr.net/npm/simple-icons@latest/icons/cursor.svg", invert: true },
  "OpenAI": { url: "https://cdn.jsdelivr.net/npm/simple-icons@latest/icons/openai.svg", invert: true },
  "Anthropic": { url: "https://cdn.jsdelivr.net/npm/simple-icons@latest/icons/anthropic.svg", invert: true },
  "Gemini": { svg: <svg viewBox="0 0 24 24" className="w-10 h-10"><defs><linearGradient id="geminiGlow" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stopColor="#FFFFFF" /><stop offset="100%" stopColor="#FFFFFF" /></linearGradient></defs><path d="M12 2C12 7.5 7.5 12 2 12C7.5 12 12 16.5 12 22C12 16.5 16.5 12 22 12C16.5 12 12 7.5 12 2Z" fill="url(#geminiGlow)"/></svg> },
  "LangGraph": { url: "/assets/images/langgraph.png", invert: true },
  "CrewAI": { url: "https://cdn.jsdelivr.net/npm/simple-icons@latest/icons/crewai.svg", invert: true },

  "n8n": { url: "https://cdn.simpleicons.org/n8n/FF6C37" },
  "Supabase": { url: "https://cdn.simpleicons.org/supabase/3ECF8E" },
  "Dify": { url: "https://cdn.simpleicons.org/dify/1C64F2" },
  "Stripe": { url: "https://cdn.simpleicons.org/stripe/635BFF" },
  "LangChain": { url: "/assets/images/langchain.svg", invert: false },
  "Ruby on Rails": { url: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/ruby/ruby-original.svg" },
  "Python": { url: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg" },
  "Next.js": { svg: <svg viewBox="0 0 180 180" className="w-12 h-12"><circle cx="90" cy="90" r="90" fill="#000000" /><path d="M149.508 157.619L69.142 54H54V125.97H66.1136V69.3836L139.999 164.845C143.333 162.614 146.509 160.218 149.508 157.619Z" fill="url(#paint0_linear)"/><path d="M115.265 54H127.379V125.97H115.265V54Z" fill="#FFFFFF"/><defs><linearGradient id="paint0_linear" x1="109" y1="116.5" x2="144.5" y2="160.5" gradientUnits="userSpaceOnUse"><stop stopColor="#FFFFFF"/><stop offset="1" stopColor="#FFFFFF" stopOpacity="0"/></linearGradient></defs></svg> },
  "React.js": { url: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg" },
  "TypeScript": { url: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/typescript/typescript-original.svg" },
  "Docker": { url: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/docker/docker-original.svg" },
  "Vercel": { url: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vercel/vercel-original.svg", invert: true },
  "Render": { url: "https://cdn.simpleicons.org/render/FFFFFF" },
  "AWS": { svg: <svg viewBox="0 0 128 128" className="w-14 h-14"><path fill="#FFFFFF" d="M36.379 53.64c0 1.56.168 2.825.465 3.75.336.926.758 1.938 1.347 3.032.207.336.293.672.293.969 0 .418-.254.84-.8 1.261l-2.653 1.77c-.379.25-.758.379-1.093.379-.422 0-.844-.211-1.266-.59a13.28 13.28 0 0 1-1.516-1.98 34.153 34.153 0 0 1-1.304-2.485c-3.282 3.875-7.41 5.813-12.38 5.813-3.535 0-6.355-1.012-8.421-3.032-2.063-2.023-3.114-4.718-3.114-8.086 0-3.578 1.262-6.484 3.833-8.671 2.566-2.192 5.976-3.286 10.316-3.286 1.43 0 2.902.125 4.46.336 1.56.211 3.161.547 4.845.926v-3.074c0-3.2-.676-5.43-1.98-6.734C26.061 32.633 23.788 32 20.546 32c-1.473 0-2.988.168-4.547.547a33.416 33.416 0 0 0-4.547 1.433c-.676.293-1.18.461-1.473.547-.296.082-.507.125-.675.125-.59 0-.883-.422-.883-1.304v-2.063c0-.676.082-1.18.293-1.476.21-.293.59-.586 1.18-.883 1.472-.758 3.242-1.39 5.304-1.895 2.063-.547 4.254-.8 6.57-.8 5.008 0 8.672 1.136 11.032 3.41 2.316 2.273 3.492 5.726 3.492 10.359v13.64Zm-17.094 6.403c1.387 0 2.82-.254 4.336-.758 1.516-.508 2.863-1.433 4-2.695.672-.8 1.18-1.684 1.43-2.695.254-1.012.422-2.23.422-3.665v-1.765a34.401 34.401 0 0 0-3.871-.719 31.816 31.816 0 0 0-3.961-.25c-2.82 0-4.883.547-6.274 1.684-1.387 1.136-2.062 2.734-2.062 4.84 0 1.98.504 3.453 1.558 4.464 1.012 1.051 2.485 1.559 4.422 1.559Zm33.809 4.547c-.758 0-1.262-.125-1.598-.422-.34-.254-.633-.84-.887-1.64L40.715 29.98c-.25-.843-.38-1.39-.38-1.687 0-.672.337-1.05 1.013-1.05h4.125c.8 0 1.347.124 1.644.421.336.25.59.84.84 1.64l7.074 27.876 6.57-27.875c.208-.84.462-1.39.797-1.64.34-.255.93-.423 1.688-.423h3.367c.8 0 1.348.125 1.684.422.336.25.633.84.8 1.64l6.653 28.212 7.285-28.211c.25-.84.547-1.39.84-1.64.336-.255-.887-.423 1.644-.423h3.914c.676 0 1.055.336 1.055 1.051 0 .21-.043.422-.086.676-.043.254-.125.59-.293 1.05L80.801 62.57c-.254.84-.547 1.387-.887 1.64-.336.255-.883.423-1.598.423h-3.62c-.801 0-1.348-.13-1.684-.422-.34-.297-.633-.844-.801-1.684l-6.527-27.16-6.485 27.117c-.21.844-.46 1.391-.8 1.684-.337.297-.926.422-1.684.422Zm54.105 1.137c-2.187 0-4.379-.254-6.484-.758-2.106-.504-3.746-1.055-4.84-1.684-.676-.379-1.137-.8-1.305-1.18a2.919 2.919 0 0 1-.254-1.18v-2.148c0-.882.336-1.304.97-1.304.25 0 .503.043.757.129.25.082.629.25 1.05.418a23.102 23.102 0 0 0 4.634 1.476c1.683.336 3.324.504 5.011.504 2.653 0 4.715-.465 6.145-1.39 1.433-.926 2.191-2.274 2.191-4 0-1.18-.379-2.145-1.136-2.946-.758-.8-2.192-1.516-4.254-2.191l-6.106-1.895c-3.074-.969-5.348-2.398-6.734-4.293-1.39-1.855-2.106-3.918-2.106-6.105 0-1.77.38-3.328 1.137-4.676a10.829 10.829 0 0 1 3.031-3.453c1.262-.965 2.696-1.684 4.38-2.188 1.683-.504 3.452-.715 5.304-.715.926 0 1.894.043 2.82.168.969.125 1.852.293 2.738.461.84.211 1.641.422 2.399.676.758.254 1.348.504 1.77.758.59.336 1.011.672 1.261 1.05.254.34.379.802.379 1.391v1.98c0 .884-.336 1.348-.969 1.348-.336 0-.883-.171-1.597-.507-2.403-1.094-5.098-1.641-8.086-1.641-2.399 0-4.293.379-5.598 1.18-1.309.797-1.98 2.02-1.98 3.746 0 1.18.421 2.191 1.261 2.988.844.8 2.403 1.602 4.633 2.316l5.98 1.895c3.032.969 5.22 2.316 6.524 4.043 1.305 1.727 1.938 3.707 1.938 5.895 0 1.812-.38 3.453-1.094 4.882-.758 1.434-1.77 2.696-3.074 3.707-1.305 1.051-2.864 1.809-4.672 2.36-1.895.586-3.875.883-6.024.883Zm0 0"/><path fill="#FF9900" d="M118 73.348c-4.432.063-9.664 1.052-13.621 3.832-1.223.883-1.012 2.062.336 1.894 4.508-.547 14.44-1.726 16.21.547 1.77 2.23-1.976 11.62-3.663 15.79-.504 1.26.59 1.769 1.726.8 7.41-6.231 9.348-19.242 7.832-21.137-.757-.925-4.388-1.79-8.82-1.726zM1.63 75.859c-.927.116-1.347 1.236-.368 2.121 16.508 14.902 38.359 23.872 62.613 23.872 17.305 0 37.43-5.43 51.281-15.66 2.273-1.688.297-4.254-2.02-3.204-15.534 6.57-32.421 9.77-47.788 9.77-22.778 0-44.8-6.273-62.653-16.633-.39-.231-.755-.304-1.064-.266z"/></svg> },
  "Ethereum": { url: "https://cdn.jsdelivr.net/npm/simple-icons@latest/icons/ethereum.svg", invert: true },
  "Solidity": { url: "https://cdn.jsdelivr.net/npm/simple-icons@latest/icons/solidity.svg", invert: true },
  "Alchemy": { url: "https://cdn.simpleicons.org/alchemy/3672F8" },
  "Reown": { svg: <svg viewBox="0 0 100 100" className="w-12 h-12"><path fillRule="evenodd" clipRule="evenodd" d="M20 15C11.7157 15 5 21.7157 5 30v40c0 8.2843 6.7157 15 15 15s15-6.7157 15-15V30c0-8.2843-6.7157-15-15-15zm-3 45h6v6h-6v-6zm38-45C46.7157 15 40 21.7157 40 30v40c0 8.2843 6.7157 15 15 15h25c8.2843 0 15-6.7157 15-15V30c0-8.2843-6.7157-15-15-15H55zm4.8 55l14-40h6.4l-14 40h-6.4z" fill="#FFFFFF"/></svg> },
  "IPFS": { url: "https://cdn.simpleicons.org/ipfs/FFFFFF" },
  "Photoshop / XD": { url: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/photoshop/photoshop-original.svg" },
  "Figma": { url: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/figma/figma-original.svg" },
  "WordPress": { url: "https://cdn.simpleicons.org/wordpress/FFFFFF" },
  "Notion": { url: "https://cdn.jsdelivr.net/npm/simple-icons@latest/icons/notion.svg", invert: true },
  "HubSpot": { url: "https://cdn.simpleicons.org/hubspot/FF7A59" }
};

const groups: [string, string[]][] = [
  ["AIエージェント", ["Cursor", "OpenAI", "Anthropic", "Gemini", "LangGraph", "CrewAI", "LangChain"]],
  ["自動化・データ", ["n8n", "Supabase", "Dify", "Stripe", "HubSpot", "Notion"]],
  ["開発言語・フレームワーク", ["Next.js", "React.js", "TypeScript", "Python", "Ruby on Rails"]],
  ["インフラ", ["Vercel", "Render", "AWS", "Docker"]],
  ["Web3", ["Ethereum", "Solidity", "Alchemy", "Reown", "IPFS"]],
  ["デザイン・制作", ["Figma", "Photoshop / XD", "WordPress"]],
];

function Logo({ name }: { name: string }) {
  const d = techData[name];
  return (
    <li className="flex w-[5.75rem] flex-col items-center gap-2 border border-white/10 bg-night-2 px-2 py-4">
      <span aria-hidden="true" className="flex h-9 w-9 items-center justify-center [&_svg]:h-9 [&_svg]:w-9">
        {d.svg ?? (
          // 外部CDNの小さなSVGのため next/image を使わない
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={d.url}
            alt=""
            width={36}
            height={36}
            loading="lazy"
            className="h-9 w-9 object-contain"
            style={d.invert ? { filter: "brightness(0) invert(1)" } : undefined}
          />
        )}
      </span>
      <span className="text-center text-xs leading-4 text-white/80">{name}</span>
    </li>
  );
}

export default function TechStack() {
  return (
    <div className="grid gap-10 lg:grid-cols-2">
      {groups.map(([title, names]) => (
        <div key={title}>
          <h3 className="border-b border-white/15 pb-3 text-base font-bold">{title}</h3>
          <ul className="mt-5 flex flex-wrap gap-2">
            {names.map((n) => (
              <Logo key={n} name={n} />
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
