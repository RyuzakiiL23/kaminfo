import Image, { type ImageProps } from "next/image";

export function StoreImage(props: ImageProps) {
  return <Image {...props} />;
}