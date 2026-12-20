export default function Footer() {
  return (
    <div className="flex flex-row items-start justify-between m-w-3xl gap-6 m-8">
      <span>
        Made by{" "}
        <a
          href="https://www.paullarkin.info"
          target="_blank"
          rel="noreferrer"
          className="underline underline-offset-4"
        >
          Paul Larkin
        </a>
      </span>
      <span className="rounded-full bg-[#f4f4f4] px-3 py-1 text-sm">
        v1.0.0
      </span>
    </div>
  );
}
