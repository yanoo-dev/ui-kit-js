import '../src/index.js';
import './preview.css';

export const globalTypes = {
  theme: {
    description: '테마',
    toolbar: {
      title: '테마',
      icon: 'paintbrush',
      items: [
        { value: 'demo', title: '데모' },
      ],
      dynamicTitle: true,
    },
  },
};

export const initialGlobals = { theme: 'demo' };

/**
 * 테마 데코레이터
 *
 * 툴바에서 고른 테마를 html 요소의 data-theme 로 반영. 테마 CSS 가 토큰만 덮어쓰므로
 * 컴포넌트 마크업·클래스는 그대로 둔 채 색·라운드·치수가 바뀐다.
 */
const withTheme = (Story, context) => {
  document.documentElement.dataset.theme = context.globals.theme || '';
  return Story();
};

/**
 * 화면 정리용 상자 데코레이터
 *
 * 스토리에 frame 을 적으면 그 클래스의 상자로 감싸서 보여준다. 코드 보기에는 나오지 않는다.
 */
const withFrame = (Story, context) => {
  const { frame } = context.parameters;

  return frame ? `<div class="${frame}">${Story()}</div>` : Story();
};

export const decorators = [withFrame, withTheme];

/** @type { import('@storybook/html-vite').Preview } */
const preview = {
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
    controls: { matchers: { color: /(background|color)$/i } },
    docs: { codePanel: true, source: { excludeDecorators: true } },
  },
};

export default preview;
