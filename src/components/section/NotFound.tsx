import notFound from '@/images/notfound.png'


const NotFound = () => {
    return (
        <div className='flex justify-center items-center bg-[#52527a] p-2 rounded mb-3'>
            <img src={notFound} alt="" />
        </div>
    );
};
export default NotFound;
