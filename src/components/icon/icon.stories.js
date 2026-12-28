import './icon.stories.css';

const NAMES = ['download', 'left', 'right', 'down', 'exit', 'check', 'search', 'list', 'grid', 'calendar', 'empty', 'reset', 'info', 'success', 'warning', 'error'];

export default {
  title: 'Components/Icon',
  argTypes: {
    name: { control: 'select', options: NAMES },
    size: {
      control: 'inline-radio',
      options: ['xs', 'sm', 'md', 'lg', 'xl', '2xl'],
      description: '16 / 18 / 24 / 32 / 40 / 48px — md(24) 는 modifier 없음',
    },
  },
  args: { name: 'download', size: 'md' },
};

/**
 * 아이콘 견본 마크업 렌더
 *
 * 기본 크기(md)는 modifier 를 붙이지 않는다. Docs 탭 「Show code」 에 04번 마크업과 같은 결과가 나온다.
 */
const renderIcon = ({ name, size }) => {
  const classes = ['icon', `icon-${name}`];

  if (size && size !== 'md') {
    classes.push(`icon-${size}`);
  }

  return `<i class="${classes.join(' ')}" aria-hidden="true"></i>`;
};

export const Default = { render: renderIcon };

export const AllIcons = {
  render: () => NAMES.map((name) => `<div class="story-icon-cell">${renderIcon({ name })}<span class="story-icon-name">${name}</span></div>`).join(''),
  parameters: {
    frame: 'sb-row story-primary',
    docs: { source: { code: NAMES.map((name) => renderIcon({ name })).join('\n') } },
  },
};

export const ColorFollowsText = {
  render: () => ['primary', 'secondary', 'muted', 'on-primary'].map((color) => `<div class="story-${color}">${renderIcon({ name: 'download' })}</div>`).join(''),
  parameters: {
    frame: 'sb-row',
    docs: {
      source: {
        code: `<!-- 색을 따로 주지 않는다. 감싼 글자의 색을 따라간다 -->
<p class="my-title"><i class="icon icon-download" aria-hidden="true"></i> 내려받기</p>

<style>
  .my-title { color: var(--color-primary); }
</style>`,
      },
    },
  },
};

export const Sizes = {
  render: () => `<i class="icon icon-download icon-sm" aria-hidden="true"></i>
<i class="icon icon-download" aria-hidden="true"></i>
<i class="icon icon-download icon-lg" aria-hidden="true"></i>`,
  parameters: { frame: 'sb-row story-primary' },
};

export const InsideButton = {
  render: () => `<a href="#" class="btn"><i class="icon icon-download" aria-hidden="true"></i><span>medium — 24px</span></a>
<a href="#" class="btn btn-small"><i class="icon icon-download" aria-hidden="true"></i><span>small — 18px</span></a>`,
  parameters: { frame: 'sb-row' },
};
