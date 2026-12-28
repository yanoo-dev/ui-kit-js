import { access, copyFile, mkdir, readFile, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';

const SOURCE = 'node_modules/lucide-static/icons';
const TARGET = 'public/icons';
const FORCE = process.argv.includes('--force');

// 우리 이름 : lucide 원본 파일명
// 디자이너 SVG 로 교체할 때 왼쪽(우리 이름)은 그대로 두고 파일만 덮어쓴다
const ICON_MAP = {
  download: 'download',        // 다운로드 버튼
  left: 'chevron-left',        // 페이지네이션 이전·처음
  right: 'chevron-right',      // 페이지네이션 다음·끝
  down: 'chevron-down',        // 셀렉트·아코디언 화살표
  exit: 'x',                   // 모달·토스트 닫기
  check: 'check',              // 체크박스
  search: 'search',            // 검색바
  list: 'list',                // 보기 전환 — 목록형
  grid: 'layout-grid',         // 보기 전환 — 카드형
  calendar: 'calendar',        // 보기 전환 — 달력형
  empty: 'inbox',              // 빈 상태 기본 엠블럼
  reset: 'rotate-ccw',         // 캘린더 초기화
};

// 크게만 쓰는 아이콘 — 선을 2 → 1 로 줄여 저장한다. 48px 에서 2px 로 보인다
const THIN = ['empty'];

/**
 * 파일이 이미 있는지 확인
 *
 * 있으면 true. 없거나 읽을 수 없으면 false.
 */
const exists = async (path) => {
  try {
    await access(path);
    return true;
  } catch {
    return false;
  }
};

/**
 * lucide 아이콘 하나를 우리 이름으로 복사
 *
 * public/icons 에 같은 이름이 이미 있으면 건너뛴다 — 디자이너 SVG 보호.
 * --force 를 주면 있어도 lucide 로 덮어쓴다. THIN 에 있는 이름은 선을 얇게 바꿔 저장한다.
 */
const syncOne = async (ours, lucide) => {
  const from = resolve(SOURCE, `${lucide}.svg`);
  const to = resolve(TARGET, `${ours}.svg`);

  if (!FORCE && (await exists(to))) {
    console.log(`건너뜀  ${ours}.svg (이미 있음)`);
    return;
  }

  if (THIN.includes(ours)) {
    const svg = await readFile(from, 'utf8');
    await writeFile(to, svg.replace('stroke-width="2"', 'stroke-width="1"'));
    console.log(`복사    ${lucide}.svg → ${ours}.svg (얇은 선)`);
    return;
  }

  await copyFile(from, to);
  console.log(`복사    ${lucide}.svg → ${ours}.svg`);
};

/**
 * 아이콘 세트 전체 동기화
 *
 * 새로 추가된 이름만 채운다. 처음 한 번 돌리면 12개가 전부 복사된다.
 */
const syncIcons = async () => {
  await mkdir(resolve(TARGET), { recursive: true });
  await Promise.all(Object.entries(ICON_MAP).map(([ours, lucide]) => syncOne(ours, lucide)));
};

syncIcons().catch((error) => {
  console.error(error);
  process.exit(1);
});
