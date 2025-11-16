import * as mediasoup from "mediasoup";

const main = async () => {
  const mediasoupWorker = await mediasoup.createWorker({
    logLevel: "debug",
    logTags: [],
    rtcMinPort: 60000,
    rtcMaxPort: 60010,
  });
};

main();