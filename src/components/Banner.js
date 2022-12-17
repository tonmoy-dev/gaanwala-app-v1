import Image from 'next/image';
import Carousel from 'react-bootstrap/Carousel';


const bannerImages = [
"https://i.ibb.co/mFBrjTJ/BANNER-2321947759707266.webp",
"https://i.ibb.co/wSr9zJ6/BANNER-289621031328349.webp",
"https://i.ibb.co/kxSsXnT/BANNER-1051196194374750.webp",
"https://i.ibb.co/fQtBNbL/BANNER-176537683427838.webp"
]

function Banner() {
  return (
    <div className="my-4">
      <Carousel
        pause="hover"
        interval={4000}
        fade={false}
        slide={true}>
        {
          bannerImages.map((img, index) => (
            <Carousel.Item as="div"
              key={index}>
              <div className="d-flex justify-content-center align-items-center">
                <Image
                  src={img}
                  alt="Banner"
                  width={1000}
                  height={300}
                  className="bannerImg"
                />
              </div>
            </Carousel.Item>
          ))
        }
      </Carousel>
    </div>
  );
};
export default Banner
