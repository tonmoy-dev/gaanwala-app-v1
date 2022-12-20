import Carousel from "react-multi-carousel";
import "react-multi-carousel/lib/styles.css";
import SongCard2 from '../../components/SongCards/SongCard2';

const SongsSlider = ({handelMusicPlay2, data, showToggle}) => {
  const responsive = {
    moreExtraExtraLarge: {
      breakpoint: { max: 2000, min: 1800 },
      items: 9,
      slidesToSlide: 5,
      partialVisibilityGutter: 0
    },
    moreExtraLarge: {
      breakpoint: { max: 1800, min: 1600 },
      items: 8,
      slidesToSlide: 4,
      partialVisibilityGutter: 0
    },
    moreLarge: {
      breakpoint: { max: 1600, min: 1400 },
      items: 7,
      slidesToSlide: 4,
      partialVisibilityGutter: 0
    },
    extraExtraLarge: {
      breakpoint: {
        max: 1400,
        min: 1200
      },
      items: 6,
      slidesToSlide: 3,
      partialVisibilityGutter: 0
    },
    extraLarge: {
      breakpoint: {
        max: 1200,
        min: 992
      },
      items: 6,
      slidesToSlide: 3,
      partialVisibilityGutter: 0
    },
    large: {
      breakpoint: {
        max: 992,
        min: 768
      },
      items: 5,
      slidesToSlide: 3,
      partialVisibilityGutter: 0
    },
    medium: {
      breakpoint: {
        max: 768,
        min: 576
      },
      items: 4,
      slidesToSlide: 2,
      partialVisibilityGutter: 0
    },
    small: {
      breakpoint: {
        max: 576,
        min: 425
      },
      items: 4,
      slidesToSlide: 2,
      partialVisibilityGutter: 0
    },
    extraSmall: {
      breakpoint: {
        max: 425,
        min: 0
      },
      items: 3,
      slidesToSlide: 1,
      partialVisibilityGutter: 0
    }
}

  return(
    <div className="wrapper-container">
      <Carousel
        additionalTransfrom={0}
        arrows
        autoPlaySpeed={3000}
        centerMode={false}
        containerclassName="container"
        draggable
        focusOnSelect={false}
        infinite={false}
        keyBoardControl
        minimumTouchDrag={80}
        pauseOnHover
        renderArrowsWhenDisabled={false}
        renderButtonGroupOutside={false}
        renderDotsOutside={false}
        partialVisible={false}
        responsive={responsive}
        rewind={false}
        rewindWithAnimation={false}
        rtl={false}
        shouldResetAutoplay
        showDots={false}
        removeArrowOnDeviceType={["extraSmall", "small", "medium"]}
        swipeable
        customTransition="all 1.5s ease-in-out"
        transitionDuration={1000}>

        {
          data?.map((dt) => (
            <SongCard2 dt={dt} key={dt._id} handelMusicPlay2={handelMusicPlay2} showToggle={showToggle}/>
          ))
        }

    </Carousel>
  </div>
)
};
export default SongsSlider;
