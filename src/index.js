import './styles/main.css';

/**
 * 범위 안 모든 컴포넌트 동작 연결
 *
 * 동작 JS 가 있는 컴포넌트(Select · Tab · Modal · Toast · Switch · Calendar)를 만들 때마다
 * 위에 import 한 줄, 아래 함수 안에 initXxx(root) 한 줄씩 늘린다. 19종이 끝나면 08번 통합본과 같아진다.
 */
const init = (root = document) => {
};

window.UiKit = { init };

document.addEventListener('DOMContentLoaded', () => init());
