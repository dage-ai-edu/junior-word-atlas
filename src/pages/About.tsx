import { ArrowUpRight, Database, Github, Heart } from "lucide-react";
import { useAtlas } from "../atlas/context";
import { REPO_URL } from "../config";

const BASE = import.meta.env.BASE_URL;

export function About() {
  const atlas = useAtlas();
  return (
    <div className="page about">
      <header className="about-hero">
        <img src={`${BASE}brand/og.webp`} alt="" />
        <div>
          <p className="eyebrow">关于初中专属词光</p>
          <h1 className="display">一词一画，点亮初中词汇。</h1>
          <p className="lede">
            这套专属词库包含初中教材精确筛出的 1,457 个词，以及小学三至六年级的 539 个补充词，共 {atlas.count.toLocaleString()} 颗星。小学部分由 451 个词光官方词条和 88 个小学教材自建词条组成；自建词条使用同版式插画、双例句、搭配及设备英音/美音朗读，并在词条中明确标注来源。
          </p>
          <p className="lede">无需注册，学习记录只保存在当前浏览器中。应用代码使用 MIT 许可证，词库内容使用 CC BY 4.0 许可证。</p>
          <div className="about-actions">
            <a className="btn btn-ghost" href={`${BASE}illustrations/`}>浏览水彩词汇图册（280 张）</a>
            <a className="btn btn-primary" href={REPO_URL} target="_blank" rel="noreferrer">
              <Github size={18} /> 查看词光原版项目
            </a>
            <a className="btn btn-ghost" href={`${REPO_URL}/tree/main/data`} target="_blank" rel="noreferrer">
              <Database size={18} /> 查看原版数据规范
            </a>
          </div>
        </div>
      </header>

      <div className="about-grid">
        <section className="panel">
          <h3 className="eyebrow">为什么记得住</h3>
          <ul className="feature-list">
            <li>
              <b>先看见。</b>每个词都有一幅画，画的就是第一句例句里发生的事。
            </li>
            <li>
              <b>再想起。</b>选义、看图补句、听音辨词、拼写，从认得走到会写。
            </li>
            <li>
              <b>刚好在快忘时重逢。</b>FSRS 是新版 Anki 用的开源记忆算法，只在你快要遗忘时安排复习。
            </li>
            <li>
              <b>分数诚实。</b>只算第一次作答。答错的词会换个题型再见一面，但不会抬高正确率。
            </li>
            <li>
              <b>进度只属于你。</b>没有账号，没有服务器，数据存在你的浏览器里，随时能导出。
            </li>
          </ul>
        </section>

        <section className="panel">
          <h3 className="eyebrow">快捷键</h3>
          <dl className="keys">
            <div>
              <dt>
                <kbd>⌘</kbd>
                <kbd>K</kbd> 或 <kbd>/</kbd>
              </dt>
              <dd>搜索任何词</dd>
            </div>
            <div>
              <dt>
                <kbd>1</kbd>–<kbd>4</kbd>
              </dt>
              <dd>选择答案</dd>
            </div>
            <div>
              <dt>
                <kbd>Enter</kbd>
              </dt>
              <dd>确认 / 继续</dd>
            </div>
            <div>
              <dt>
                <kbd>←</kbd> <kbd>→</kbd>
              </dt>
              <dd>词卡里切换上一个、下一个</dd>
            </div>
            <div>
              <dt>
                <kbd>Esc</kbd>
              </dt>
              <dd>关闭弹窗</dd>
            </div>
          </dl>
        </section>

        <section className="panel">
          <h3 className="eyebrow">内容从哪里来</h3>
          <p className="muted">
            释义、例句、搭配、提示、插画和音频均来自 Word Atlas（词光）开源版。本专属版只做课本词汇筛选和产品命名调整，没有重新生成这些内容。原版内容经过结构与一致性自动校验，但没有逐条人工审校。
          </p>
          <p className="muted">本词表先按教材单词表与原版词库精确匹配。小学独有的 655 个候选中，450 个直接采用官方完整词条；81 个短语按你的要求不收入；余下 124 个单词经过词形归并后，由 1 个新增官方原形词和 88 个自建原形词完整覆盖，避免把 ate/eat、bigger/big 之类重复做成两张卡。九年级下册课本在本次资料库中缺失，因此当前版本未覆盖九年级下册。</p>
          <p className="muted">原项目：Word Atlas contributors（词光）。代码使用 MIT 许可证；词库文本、插画与词条录音使用 CC BY 4.0 许可证。</p>
        </section>

        <section className="panel">
          <h3 className="eyebrow">给开发者</h3>
          <p className="muted">
            <code>data/word-atlas.json</code> 和 <code>.csv</code> 是本专属版的筛选词库；<code>public/atlas</code> 里是网页使用的分块数据、插画和音频。初中与小学筛选依据分别保存在 <code>data/junior-source</code> 和 <code>data/primary-source</code>，便于复核。
          </p>
          <a className="link" href={`${REPO_URL}#readme`} target="_blank" rel="noreferrer">
            阅读文档 <ArrowUpRight size={14} />
          </a>
        </section>
      </div>
      <p className="colophon">
        <Heart size={14} /> 做给每一个在背单词的人。
      </p>
    </div>
  );
}
