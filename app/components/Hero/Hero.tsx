
const futur = [
    {
        title:"Introducing an extensible editor",
        desc:"Blogr features an exceedingly intuitive interface which lets you focus on one thing: creating content. The editor supports management of multiple blogs and allows easy manipulation of embeds such as images, videos, and Markdown. Extensibility with plugins and themes provide easy ways to add functionality or change the looks of a blog.",
    },
    {
        title:"Robust content management",
        desc:"Flexible content management enables users to easily move through posts. Increase the usability of your blog by adding customized categories, sections, format, or flow. With this functionality, you’re in full control."
    },
]

function Hero() {
return (
    <div className="pb-9">

        <div className="py-22 flex items-center justify-center">
            <h1 className="text-gray-800 font-semibold text-2xl">Designed for the future</h1>
        </div>

        <div className="flex flex-col-reverse md:flex-row justify-between ">
            <div className="flex flex-col gap-9">
                {futur.map((item) => (
                    <div className="container mx-auto">
                        <h2 className="text-gray-800 font-semibold text-2xl">{item.title}</h2>
                        <p className="text-gray-500 pt-6 text-md">{item.desc}</p>
                    </div>
                ))}
            </div>

            <div>
                <img className="md:w-245" src="./images/illustration-editor-desktop.svg" alt="" />
            </div>
        </div>

    </div>
)
}

export default Hero
