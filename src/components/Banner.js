import Image from "next/image";
import useSWR from "swr";
import Carousel from "react-bootstrap/Carousel";

/*const bannerImages = [
  "https://i.ibb.co/mFBrjTJ/BANNER-2321947759707266.webp",
  "https://i.ibb.co/wSr9zJ6/BANNER-289621031328349.webp",
  "https://i.ibb.co/kxSsXnT/BANNER-1051196194374750.webp",
  "https://i.ibb.co/fQtBNbL/BANNER-176537683427838.webp",
];*/
const fetcher = (url) => fetch(url).then((res) => res.json());

function Banner() {
  const { data, isLoading } = useSWR("/api/sliderImg", fetcher);
  console.log(data);
  return (
    <div className="my-4">
      {isLoading && <div>Loading......</div>}
      {!isLoading && (
        <Carousel pause="hover" interval={4000} fade={false} slide={true}>
          {data?.map((slider) => (
            <Carousel.Item key={slider._id} as="div">
              <Image
                src={slider.img}
                alt="Banner"
                width={1200}
                height={400}
                priority
                style={{
                  maxWidth: "100%",
                  height: "auto",
                }}
                className="bannerImg"
              />
            </Carousel.Item>
          ))}
        </Carousel>
      )}
    </div>
  );
}
export default Banner;
