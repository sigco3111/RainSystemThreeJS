import { defineConfig } from 'vite';

// GitHub Pages는 저장소명을 prefix로 붙여 호스팅한다
// (예: https://<user>.github.io/RainSystemThreeJS/). 자산을 절대경로로
// 참조하면 /Material_1/... 처럼 prefix가 빠진 채 도메인 루트로 가서
// 404가 떨어진다. Vercel은 '/'에서 호스팅되므로 base='/RainSystemThreeJS/'면
// 양쪽 다 호환된다. 코드에서는 import.meta.env.BASE_URL을 통해 일관 처리한다.
export default defineConfig({
  base: '/RainSystemThreeJS/',
  server: {
    port: 5173,
    open: true,
  },
});
