const laap = [
    {
        title:'Free, open, simple',
        desc:'Blogr is a free and open source application backed by a large community of helpful developers. It supports features such as code syntax highlighting, RSS feeds, social media integration, third-party commenting tools, and works seamlessly with Google Analytics. The architecture is clean and is relatively easy to learn.',
    },
    {
        title:'Powerful tooling',
        desc:'Batteries included. We built a simple and straightforward CLI tool that makes customization and deployment a breeze, butcapable of producing even the most complicated sites.',
    },
]

function Lap() {
return (
    <div className="md:pt-88 flex flex-col md:flex-row">
        <div className="w-full">
            <img className="w-166" src="./images/illustration-laptop-desktop.svg" alt="" />
        </div>
        <div className="container mx-auto pt-16">
            {laap.map((item)=> (
                <div className="py-6">
                    <h1 className="text-gray-700 font-semibold text-2xl">{item.title}</h1>
                    <p className="text-gray-500 text-sm md:w-122 pt-5 tracking-[1px]">{item.desc}</p>
                </div>
            ))}
        </div>
    </div>
)
}

export default Lap
