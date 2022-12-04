import Image from 'next/image';
import React from 'react';
import Carousel from 'react-bootstrap/Carousel';

function Banner() {
    return (
        <div>
            
            <Carousel style={{ marginTop: "70px", backgroundColor: "black" }}>
                <Carousel.Item >
                    <Image
                        src="/Image/1.jpg"
                        alt="First slide"
                        width={500}
                        height={500}
                        
                        />
                        {/* // style={{objectFit: "contain", width: "100%", maxWidth: "980px", height: "500px", margin: "auto", display: "flex", justifyContent: "center" }} */}
                </Carousel.Item>
                <Carousel.Item >
                    <Image
                        src="/Image/2.jpg"
                        alt="First slide"
                        width={500}
                        height={500}
                        />
                        {/* // style={{objectFit: "contain", width: "100%", maxWidth: "980px", height: "500px", margin: "auto", display: "flex", justifyContent: "center" }}  */}
                </Carousel.Item>
                <Carousel.Item >
                    <Image
                        src="/Image/3.jpg"
                        alt="First slide"
                        width={500}
                        height={500}
                        />
                        {/* // style={{objectFit: "contain", width: "100%", maxWidth: "980px", height: "500px", margin: "auto", display: "flex", justifyContent: "center" }}  */}
                </Carousel.Item>

            </Carousel>
        </div>
    )
}

export default Banner
