const Stream = require("node-rtsp-stream");
const liveServer = require("live-server");

const config = require("./web/config.json");

const { cams } = config;

console.log("*** stream being made!");

cams.forEach(({ name, url, port }) => {
  new Stream({
    name,
    streamUrl: url,
    wsPort: port,
    ffmpegOptions: {
      // options ffmpeg flags
      "-stats": "", // an option with no neccessary value uses a blank string
      "-r": 25, // options with required values specify the value after the key
    },
  });
});

const params = {
  port: 5500, // Set the server port. Defaults to 8080.
  host: "0.0.0.0", // Set the address to bind to. Defaults to 0.0.0.0 or process.env.IP.
  root: "/web", // Set root directory that's being served. Defaults to cwd.
  open: false, // When false, it won't load your browser by default.
  ignore: "", // comma-separated string for paths to ignore
  file: "index.html", // When set, serve this file (server root relative) for every 404 (useful for single-page applications)
  wait: 1000, // Waits for all changes, before reloading. Defaults to 0 sec.
  logLevel: 2, // 0 = errors only, 1 = some, 2 = lots
};

liveServer.start(params);
