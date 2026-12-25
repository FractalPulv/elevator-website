import Image from "next/image";
import { APP_STORE_URL, IN_STORE } from "@/app/lib/site";

export function StoreButtons() {
  if (!IN_STORE)
    return <p className="store-soon">Coming soon to the App Store</p>;

  return (
    <div className="flex flex-col items-start gap-3">
      <a
        href={APP_STORE_URL}
        aria-label="Download on the App Store"
        className="store-link"
      >
        <Image
          src="/appstore-badge.svg"
          alt="Download on the App Store"
          width={158}
          height={52}
          priority
        />
      </a>
    </div>
  );
}
