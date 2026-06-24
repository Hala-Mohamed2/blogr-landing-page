const prod = ['Overview' , 'Pricing' , 'Marketplace' , 'Features' , 'Integrations'];
const comp = ['About' , 'Team' , 'Blog' , 'Careers' ];
const connect = ['Contact' , 'Newsletter' , 'LinkedIn' ];

function Footer() {
return (
    <div className="bg-gray-800 md:h-88 rounded-tr-[70px]">

        <div className="container mx-auto py-13 flex flex-col md:flex-row gap-6 md:gap-0 text-center justify-between">

            <div className="text-center mx-auto md:mx-0">
                <img  src="./images/logo.svg" alt="" />
            </div>
            <div className="flex flex-col text-zinc-400 pt-2">
                <h5 className="text-white font-semibold">Product</h5>
                {prod.map((item)=> (
                    <a className="text-sm pt-2" key={item} href="">{item}</a>
                ))}
            </div>
            <div className="flex flex-col text-zinc-400 pt-2">
                <h5 className="text-white font-semibold">Company</h5>
                {comp.map((item)=> (
                    <a className="text-sm pt-2" key={item} href="">{item}</a>
                ))}
            </div>
            <div className="flex flex-col text-zinc-400 pt-2">
                <h5 className="text-white font-semibold">Connect</h5>
                {connect.map((item)=> (
                    <a className="text-sm pt-2" key={item} href="">{item}</a>
                ))}
            </div>

        </div>

    </div>
)
}

export default Footer
