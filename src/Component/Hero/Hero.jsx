import GroceryImage from '../../assets/grocery.png';
import Button from '../Button/Button';
const Hero = () => {
    return (
        <section>
            <div className=' min-h-screen max-w-[1400px] mx-auto px-10 flex md:flex-row flex-col items-center md:pt-20 pt-32 '>
                {/* hero content */}
                <div className='flex-1'>
                    <span className='bg-orange-100 text-orange-500 text-lg px-5 py-2 rounded-full'>Fresh & Healthy</span>
                    <h1 className='md:text-7xl20 text-5xl font-bold mt-5'>
                         Taste Organic <span className='text-orange-500'>Fruits</span> & <span className='text-orange-500'>Veggies</span> <br />In Your City
                    </h1>
                    <p className='text-zinc-600 md:text-lg text-base max-w-[530px] mt-5 mb-10'>Bred for a high content of beneficial substances. Our products are all fresh and healthy.</p>
                    <Button  content="Show Now"/>
                </div>
                {/* hero image  */}
                <div className='flex-1'>
                    <img src={GroceryImage} alt="hero image" />
                </div>
            </div>
        </section>
    );
}

export default Hero;
