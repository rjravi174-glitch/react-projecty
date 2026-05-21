import Heading from '../Heading/Heading';
import { FaLeaf, FaSeedling, FaShieldAlt } from "react-icons/fa";
import { FaHeart } from "react-icons/fa";
import Basket from '../../assets/basket-full-vegetables.png';

const Values = () => {
    const leftValues = values .slice(0, 2).map(item =>{
        return (
            <div  key={item.Id} className='flex md:flex-row-reverse items-center gap-7'>
                <div>
                    <span className='flex justify-center items-center text-3xl text-white bg-gradient-to-b from-orange-600 w-15 h-15 rounded-full'>{item.icon}</span>
                </div>

                <div className='md:text-right'>
                    <h3 className='text-zinc-800 text-3xl font-bold'>{item.title}</h3>
                    <p className='text-zinc-600 mt-2'>{item.para}</p>
                </div>
            </div>
        )
    })
     const rightValues = values .slice(2).map(item =>{
        return (
            <div key={item.Id} className='flex items-center gap-7 '>
                <div>
                    <span className='flex justify-center items-center text-3xl text-white bg-gradient-to-b from-orange-600 w-15 h-15 rounded-full'>{item.icon}</span>
                </div>

                <div>
                    <h3 className='text-zinc-800md text-3xl font-bold'>{item.title}</h3>
                    <p className='text-zinc-600 mt-2'>{item.para}</p>
                </div>
            </div>
        )
    })
    
    return (
        <section id="about" className="scroll-mt-24">
              <div className='max-w-[1400px] mx-auto px-10 py-20'>
                <Heading highlight="our" heading="Values" />
                <div className='flex md:flex-row flex-col gap-15 md:gap-3 mt-15'>
                    {/* left values */}
                    <div className='md:min-h-100 gap-15 flex flex-col  justify-between' >
                        {leftValues}

                    </div>

                    <div className='md:flex w-1/2 hidden'>
                        <img src={Basket} />
                    </div>
                    {/* Right values */}
                    <div className='md:min-h-100  gap-15 flex flex-col justify-between'>
                        {rightValues}
                    </div>

                </div>

             </div>
                
                
         </section>
    );
}

export default Values;

const values = [
  {
    Id: 1,
    title: "Trust",
    para:
      "It is a long established fact that a reader will be distracted by the readable.",
    icon: <FaHeart />,
  },

  {
    Id: 2,
    title: "Always Fresh",
    para:
      "It is a long established fact that a reader will be distracted by the readable.",
    icon: <FaLeaf />,
  },

  {
    Id: 3,
    title: "Food Safety",
    para:
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry.",
    icon: <FaShieldAlt/>,
  },

  {
    Id: 4,
    title: "100% Organic",
    para:
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry.",
    icon: <FaSeedling />,
  },
];
