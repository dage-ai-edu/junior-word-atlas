import { ArrowLeft, ArrowRight, BookOpen, ExternalLink, Headphones, Sparkles } from "lucide-react";
import { go, type Route } from "../lib/router";

type Level = "A1" | "A2" | "B1";

type Story = {
  id: string;
  level: Level;
  title: string;
  zh: string;
  words: string;
  paragraphs: { en: string; zh: string }[];
};

const LEVELS: Level[] = ["A1", "A2", "B1"];
const STORIES: Story[] = [
  {
    id: "lamp-by-the-window",
    level: "A1",
    title: "A Lamp by the Window",
    zh: "窗边的一盏灯",
    words: "52 词",
    paragraphs: [
      {
        en: "Ming has a small desk by the window. Every evening, he turns on a warm lamp and opens his English book.",
        zh: "小明的窗边有一张小书桌。每天晚上，他都会打开一盏暖灯，翻开英语书。",
      },
      {
        en: "He learns five new words, reads them aloud, and draws one tiny star. The stars show him that small steps can shine.",
        zh: "他学习五个新词，大声读出来，再画一颗小星星。这些星星告诉他，小小的进步也会发光。",
      },
    ],
  },
  {
    id: "question-before-answer",
    level: "A2",
    title: "The Question Before the Answer",
    zh: "答案之前的问题",
    words: "82 词",
    paragraphs: [
      {
        en: "Lina once asked AI for every answer. The work became faster, but she could not explain what she had learned.",
        zh: "莉娜以前每道题都向 AI 要答案。作业变快了，可她说不清自己究竟学会了什么。",
      },
      {
        en: "Now she writes down three things first: her goal, what she already knows, and where she gets stuck. AI asks one question at a time. When the screen closes, Lina tries again by herself.",
        zh: "现在，她会先写下三件事：目标、已经知道的内容，以及具体卡在哪里。AI 每次只追问一个问题。关掉屏幕后，莉娜再独立试一次。",
      },
    ],
  },
  {
    id: "mistakes-became-evidence",
    level: "B1",
    title: "The Day Mistakes Became Evidence",
    zh: "当错误开始成为证据",
    words: "118 词",
    paragraphs: [
      {
        en: "For a long time, Bo wrote the same word under every wrong answer: careless. It sounded reasonable, yet it never told him what to change.",
        zh: "很长一段时间里，博博会在每道错题下面写同一个词：粗心。听起来似乎合理，却从没告诉他该改变什么。",
      },
      {
        en: "One afternoon, he slowed down and found the first broken step. Sometimes he had misunderstood the question; sometimes he knew the rule but used it outside its conditions. He began recording that first break instead of blaming himself.",
        zh: "一天下午，他慢下来，找到了最先断掉的那一步。有时是读错题意，有时是知道规则却用错了条件。他开始记录第一个断点，而不再责怪自己。",
      },
      {
        en: "A week later, a new problem appeared. Bo solved it without help. His old mistake had become useful evidence.",
        zh: "一周后，一道陌生题出现了。博博没有求助就做了出来。曾经的错误，终于变成了有用的证据。",
      },
    ],
  },
];

const ORIGINAL_LIBRARY = "https://0xlei.tech/words/#/books/the-little-prince";

export function Reading({ route }: { route: Extract<Route, { page: "read" }> }) {
  const level = LEVELS.includes(route.level as Level) ? (route.level as Level) : undefined;
  const story = STORIES.find((item) => item.id === route.article);
  if (story) return <StoryReader story={story} />;
  const visible = level ? STORIES.filter((item) => item.level === level) : STORIES;

  return (
    <section className="reading-page page">
      <header className="reading-hero">
        <div>
          <p className="eyebrow">书房 · READ & GROW</p>
          <h1>
            从一篇短文，
            <br />
            走进更大的世界。
          </h1>
          <p>保留前三个阅读级别：A1、A2、B1。先读懂，再朗读，最后合上页面用自己的话讲出来。</p>
        </div>
        <BookOpen aria-hidden="true" />
      </header>

      <section className="reading-next">
        <div>
          <small>下一篇</small>
          <h2>{visible[0]?.title}</h2>
          <p>
            {visible[0]?.zh} · {visible[0]?.level} · {visible[0]?.words}
          </p>
        </div>
        {visible[0] && (
          <button onClick={() => go({ page: "read", level, article: visible[0].id })} aria-label={`阅读 ${visible[0].title}`}>
            <ArrowRight />
          </button>
        )}
      </section>

      <div className="reading-heading">
        <div>
          <small>短文列表</small>
          <h2>{STORIES.length} 篇原创分级短文</h2>
        </div>
        <div className="reading-levels" aria-label="阅读级别">
          <button className={!level ? "is-on" : ""} onClick={() => go({ page: "read" })}>
            全部
          </button>
          {LEVELS.map((item) => (
            <button key={item} className={level === item ? "is-on" : ""} onClick={() => go({ page: "read", level: item })}>
              {item}
            </button>
          ))}
        </div>
      </div>

      <div className="reading-grid">
        {visible.map((item) => (
          <button className="reading-card" key={item.id} onClick={() => go({ page: "read", level, article: item.id })}>
            <span>{item.level}</span>
            <h3>{item.title}</h3>
            <p>{item.zh}</p>
            <small>{item.words} · 未练习</small>
          </button>
        ))}
      </div>

      <section className="reading-bookcase">
        <div className="little-prince-cover" aria-hidden="true">
          <span>★</span>
          <b>
            THE
            <br />
            LITTLE
            <br />
            PRINCE
          </b>
        </div>
        <div>
          <p className="eyebrow">原版书</p>
          <h2>The Little Prince</h2>
          <p>《小王子》· B1 · 27 章</p>
          <p className="reading-rights">原站的完整新译、插图与双语音频未包含在开源仓库许可中，因此这里保留原作者的完整阅读入口，不擅自复制内容。</p>
          <a className="btn btn-primary" href={ORIGINAL_LIBRARY} target="_blank" rel="noreferrer">
            在词光原站完整阅读 <ExternalLink size={17} />
          </a>
        </div>
      </section>
    </section>
  );
}

function StoryReader({ story }: { story: Story }) {
  const index = STORIES.findIndex((item) => item.id === story.id);
  const next = STORIES[(index + 1) % STORIES.length];
  return (
    <article className="reader-page page">
      <button className="reader-back" onClick={() => go({ page: "read", level: story.level })}>
        <ArrowLeft size={18} /> 返回书房
      </button>
      <header>
        <span>{story.level}</span>
        <h1>{story.title}</h1>
        <p>
          {story.zh} · {story.words}
        </p>
      </header>
      <div className="reader-copy">
        {story.paragraphs.map((paragraph) => (
          <section key={paragraph.en}>
            <p>{paragraph.en}</p>
            <p>{paragraph.zh}</p>
          </section>
        ))}
      </div>
      <aside className="reader-practice">
        <Headphones />
        <div>
          <b>读完以后</b>
          <p>朗读一遍，再关掉页面，用自己的话讲出这篇短文。</p>
        </div>
        <Sparkles />
      </aside>
      <button className="reader-next" onClick={() => go({ page: "read", level: next.level, article: next.id })}>
        下一篇：{next.title}
        <ArrowRight />
      </button>
    </article>
  );
}
