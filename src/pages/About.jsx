import React from 'react'
import Title from '../components/Title'
import { assets } from '../assets/assets'
import NewsletterBox from '../components/NewsletterBox'

const About = () => {
  return (
    <div>

      <div className='text-2xl text-center pt-8 border-t'>
  <Title text1={'ABOUT'} text2={'US'}/>

      </div>
      <div className='my-10 flex flex-col md:flex-row gap-16'>
        <img className='w-full md:max-w-[450px]' src={assets.about_img} alt="" />
        <div className='flex flex-col justify-center gap-6 md:w-2/4 text-gray-600'>
        <p>Mesque is the buying and selling of goods and services over the internet. It allows businesses to reach a global market and operate 24/7, providing convenience to consumers and scalability for sellers. e-commerce platforms offer a range of tools for inventory management, payment processing, and customer engagement.</p>
        <p>E-commerce, short for electronic commerce, refers to the online exchange of goods, services, and digital products. It has revolutionized the way consumers interact with brands and how companies deliver value.</p>
        <b className='text-gray-800'>Our Mission</b>
        <p>Our mission is to provide a seamless and enjoyable shopping experience for our customers, offering a wide range of high-quality products at competitive prices. We strive to build long-lasting relationships with our customers by prioritizing their needs and preferences.</p>
        </div>

      </div>
      <div className='text-xl py-4'>
          <Title text1={'WHY'} text2={'CHOOSE US'}/>
      </div>

      <div className='flex flex-col md:flex-row text-sm mb-20'>
        <div className='border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
          <b>Quality Assurance:</b>
          <p className='text-gray-600'>We prioritize quality in every product we offer, ensuring that our customers receive only the best.</p>
        </div>
        <div className='border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
          <b>Convenience:</b>
          <p className='text-gray-600'>Our user-friendly platform makes shopping easy and enjoyable, allowing customers to find what they need quickly.</p>
        </div>
        <div className='border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
          <b>Customer Support:</b>
          <p className='text-gray-600'>We are committed to providing excellent customer service, ensuring that our customers have a positive experience.</p>
          </div>

      </div>

      <NewsletterBox />

    </div>
  )
}

export default About