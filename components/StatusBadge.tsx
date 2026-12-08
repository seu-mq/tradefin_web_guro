// 확인 기록의 상태 배지: 색 + 글자(색만으로 구분하지 않는다).
const STYLE: Record<string, string> = {
  "확인 필요": "border-warn text-warn",
  "확인 완료": "border-accent text-accent",
  보류: "border-line text-muted",
};

export default function StatusBadge({ status }: { status: string }) {
  return (
    <span
      className={`inline-flex items-center whitespace-nowrap rounded border px-1.5 text-sm font-semibold ${
        STYLE[status] ?? "border-line text-muted"
      }`}
    >
      {status}
    </span>
  );
}
