import { otel } from "eve/instrumentation/otel";
import { guestTracePolicy } from "@/palines/plugins/guest-chat/guest-retention";

export default otel({ tracePolicy: guestTracePolicy });
