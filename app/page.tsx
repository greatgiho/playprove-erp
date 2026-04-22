import { redirect } from 'next/navigation';

/** 루트 `/`는 미들웨어에서도 `/dashboard`로 보내고, 여기서도 한 번 더 보장합니다. */
export default function RootPage() {
  redirect('/dashboard');
}
