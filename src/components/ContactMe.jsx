const ContactMe = () => {
   return <div id="contact" className="w-full66">
        <div className="description max-w-[400px] m-auto">
        <h1 className="text-[2.5rem] text-center font-bold text-red-300 get-text">Get In Touch</h1>
         <div className="bg-red-300 h-[11px] w-48 rounded mb-2 m-auto get-text-u"></div>
        <h4 className="font-light">Let's create something amazing together</h4><h3 className="font-light">Let's create some good projects together.</h3>
        </div>
        <div className="form">
            <form className="form-body">
            <h3 className="text-center font-bold">Connect with me</h3>
                 <div className="input-group">
                    <input type="text" placeholder="Name"/>
                 </div>
                 <div className="input-group">
                    <input type="email" placeholder="Email"/>
                 </div>
                 <div className="input-group">
                    <textarea name="message" placeholder="Message" rows={5} ></textarea>
                 </div>
                 <button>Submit</button>
            </form>
        </div>
   </div>
}

export default ContactMe;