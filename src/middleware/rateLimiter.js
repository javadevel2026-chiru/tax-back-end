import {rateLimit} from 'express-rate-limit';
const limiter= rateLimit({
    windowMs: 1*60*1000 , // 15 minutes
    limit: 10, // Limit each Ip to 100 request per window (here, per 15 minuts)
    standardHeaders: 'draft-8', // draft-6: `RateLimit-*` headers, draft-7 & draft-8 combined Ratelimit header
    legacyHeaders:false, // Disable the X-RateLimit-* headers.
    ipv6Subnet:56 // set to 60 to 64 to be less aggressive or 52 or 48 to be more aggressive
    //store: ..// Redis, Memcachedm etc. see below.
})

export default limiter;