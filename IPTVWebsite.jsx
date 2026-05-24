export default function IPTVWebsite() {
  return (
    <div className="min-h-screen bg-black text-white font-sans">
      <section className="bg-gradient-to-r from-purple-900 via-black to-blue-900 py-20 px-6 text-center">
        <h1 className="text-5xl md:text-7xl font-bold mb-6">
          Premium IPTV Service
        </h1>

        <p className="text-xl text-gray-300 max-w-2xl mx-auto mb-8">
          13,000+ Live Channels • HD & 4K Streaming • Movies • Sports
        </p>

        <a
          href="https://wa.me/923193056614"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-green-500 hover:bg-green-600 px-8 py-4 rounded-2xl text-lg font-bold"
        >
          WhatsApp Now
        </a>
      </section>

      <section className="py-20 px-6 bg-zinc-950">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-8">All Devices Supported</h2>

          <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
            {['Smart TV', 'Android', 'iPhone', 'Firestick', 'PC/Mac'].map((device) => (
              <div
                key={device}
                className="bg-zinc-900 py-6 rounded-2xl"
              >
                <p>{device}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-6 bg-zinc-900">
        <div className="max-w-3xl mx-auto bg-black p-10 rounded-3xl">
          <h2 className="text-4xl font-bold text-center mb-6">
            Get Free IPTV Trial
          </h2>

          <form
            onSubmit={(e) => {
              e.preventDefault();

              const name = e.target.name.value;
              const device = e.target.device.value;
              const whatsapp = e.target.whatsapp.value;

              const message =
                `Hello, I want a Free IPTV Trial.%0A%0AName: ${name}%0ADevice: ${device}%0AWhatsApp: ${whatsapp}`;

              window.open(
                `https://wa.me/923193056614?text=${message}`,
                "_blank"
              );
            }}
            className="space-y-6"
          >
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              required
              className="w-full bg-zinc-900 border border-zinc-700 rounded-2xl px-5 py-4"
            />

            <input
              type="text"
              name="device"
              placeholder="Your Device"
              required
              className="w-full bg-zinc-900 border border-zinc-700 rounded-2xl px-5 py-4"
            />

            <input
              type="text"
              name="whatsapp"
              placeholder="WhatsApp Number"
              required
              className="w-full bg-zinc-900 border border-zinc-700 rounded-2xl px-5 py-4"
            />

            <button
              type="submit"
              className="w-full bg-purple-600 hover:bg-purple-700 py-4 rounded-2xl font-bold"
            >
              Request Free Trial
            </button>
          </form>
        </div>
      </section>
    </div>
  )
}
