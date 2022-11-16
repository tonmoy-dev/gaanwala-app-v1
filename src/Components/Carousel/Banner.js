import React from 'react'
import Image from 'next/image'
import Carousel from 'react-bootstrap/Carousel';

function Banner() {
    return (
        <div>
            <Carousel style={{ marginTop: "70px", backgroundColor: "black" }}>
                <Carousel.Item >
                    <Image
                        src="/Image/1.jpg"
                        style={{objectFit: "contain", width: "100%", maxWidth: "980px", height: "500px", margin: "auto", display: "flex", justifyContent: "center" }}
                        alt="First slide"
                        width={500}
                        height={500}

                    />
                </Carousel.Item>
                <Carousel.Item >
                    <Image
                        src="/Image/2.jpg"
                        style={{objectFit: "contain", width: "100%", maxWidth: "980px", height: "500px", margin: "auto", display: "flex", justifyContent: "center" }} alt="First slide"
                        width={500}
                        height={500}
                    />
                </Carousel.Item>
                <Carousel.Item >
                    <Image
                        src="/Image/3.jpg"
                        style={{objectFit: "contain", width: "100%", maxWidth: "980px", height: "500px", margin: "auto", display: "flex", justifyContent: "center" }} alt="First slide"
                        width={500}
                        height={500}
                    />
                </Carousel.Item>

            </Carousel>
        </div>
    )
}

export default Banner
