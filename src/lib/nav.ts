import { getCollection } from 'astro:content';

// 顶部横向菜单：顺序就是这里的顺序
// groups 决定左栏分组的显示名和顺序；没列到的文件夹自动排在后面（用文件夹名当标题）
export const sections = [
  { id: 'seo', label: 'SEO', groups: [['basics', '基础'], ['content', '内容'], ['on-page', '页面'], ['technical', '技术'], ['links', '链接'], ['analytics', '分析']] },
  { id: 'geo', label: 'GEO', groups: [['basics', '基础'], ['answers', '答案'], ['entities', '实体'], ['machine', '机器'], ['measurement', '测量'], ['platform', '平台']] },
  { id: 'social', label: '社媒联动', groups: [['concepts', '概念'], ['community', '用户与社区'], ['content', '社交与内容'], ['visual', '视觉与发现'], ['technical', '技术与创客'], ['trends', '趋势与需求']] },
  { id: 'google-algorithm', label: 'Google 算法', groups: [['overview', '概览'], ['quality', '质量'], ['semantics', '语义'], ['links', '链接'], ['signals', '信号']] },
  { id: 'content-quality', label: '内容质量评估', groups: [['dimensions', '维度'], ['examples', '实例']] },
  { id: 'skyscraper', label: '摩天大楼优化', groups: [['examples', '示例']] },
  { id: 'link-graph', label: '链接图谱', groups: [['concepts', '概览'], ['spec', '规范'], ['examples', '实例']] },
  { id: 'brand-entity-audit', label: '品牌实体检测', groups: [['concepts', '概念'], ['spec', '规范'], ['examples', '案例']] },
  { id: 'link-automation', label: '链接自动化', groups: [['concepts', '概念'], ['spec', '规范'], ['examples', '示例']] },
  { id: 'paper', label: '论文', groups: [['s1', 'S1 共识建模'], ['s2', 'S2 增益与证据验证'], ['s3', 'S3 知识图谱与结构洞'], ['s4', 'S4 评分与发布门控']] },
];

/* 以后再加栏目：把对应那行移进上面的数组，并建好 content/<id>/index.md
  { id: 'xeo', label: 'XEO', groups: [['basics', '概览'], ['pairing', '配合'], ['platforms', '平台']] },
  { id: 'programmatic-seo', label: '程序化 SEO', groups: [['basics', '概览'], ['build', '执行'], ['risk', '风险']] },
  { id: 'prompts', label: '提示词' },
  { id: 'skills', label: '技能' },
  { id: 'blog', label: '博客' },
  { id: 'project', label: '项目' },
  { id: 'about-me', label: '关于我' },
*/

// 目录标题来自 frontmatter.title，'index' 是站点首页；'seo' 是 content/seo/index.md
export const urlOf = (id) => (id === 'index' ? '/' : `/${id}/`);

// 子文件夹名 -> 左栏分组标题：'content-ops' -> 'Content Ops'
const labelOf = (folder) =>
  folder.replace(/-/g, ' ').replace(/\b[a-z]/g, (c) => c.toUpperCase());

export async function getNav() {
  const all = await getCollection('docs');
  const byOrder = (a, b) => a.order - b.order || a.title.localeCompare(b.title);

  return sections.map((s) => {
    const pages = all
      .filter((p) => p.id === s.id || p.id.startsWith(`${s.id}/`))
      .map((p) => {
        // 'seo' -> 栏目首页；'seo/xxx' -> 直属页面；'seo/basics/xxx' -> 分组页面
        const rest = p.id === s.id ? '' : p.id.slice(s.id.length + 1);
        const folder = rest.includes('/') ? rest.split('/')[0] : undefined;
        return { title: p.data.title, url: urlOf(p.id), order: p.data.order, folder };
      });

    const groups = [];
    const root = pages.filter((p) => !p.folder).sort(byOrder);
    if (root.length) groups.push({ label: '', pages: root });

    const configured = s.groups ?? [];
    const folders = [...new Set(pages.map((p) => p.folder).filter(Boolean))];
    folders.sort((a, b) => {
      const ia = configured.findIndex(([id]) => id === a);
      const ib = configured.findIndex(([id]) => id === b);
      return (ia < 0 ? 99 : ia) - (ib < 0 ? 99 : ib) || a.localeCompare(b);
    });

    for (const folder of folders) {
      const label = configured.find(([id]) => id === folder)?.[1] ?? labelOf(folder);
      groups.push({ label, pages: pages.filter((p) => p.folder === folder).sort(byOrder) });
    }

    // 没建栏目首页时，菜单直接指向该栏第一个页面，避免指向不存在的地址
    const first = groups[0]?.pages[0]?.url;
    const url = s.url ?? (pages.some((p) => p.url === `/${s.id}/`) ? `/${s.id}/` : first ?? `/${s.id}/`);

    // pages 是扁平的整栏顺序，页面底部的上/下页按它走
    return { ...s, url, groups, pages: groups.flatMap((g) => g.pages) };
  });
}
