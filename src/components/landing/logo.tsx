import Image from "next/image";

type LogoProps = {
  src: string;
  name: string;
};

export function Logo({ src, name }: LogoProps) {
  return (
    <div className="flex size-14 items-center justify-center rounded-2xl bg-white shadow-logo">
      <Image
        src={src}
        alt={`${name}'s logo`}
        width={512}
        height={415}
        sizes="40px"
        loading="eager"
        className="h-auto w-10"
      />
    </div>
  );
}
