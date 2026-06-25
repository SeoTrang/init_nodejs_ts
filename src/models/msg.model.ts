import { MSG_AUDIO_TYPE, MSG_BUSINESS_CARD_TYPE, MSG_FILE_TYPE, MSG_IMG_TYPE, MSG_TEXT_TYPE, MSG_VIDEO_TYPE } from "../constants/msg.constant";


export interface MsgStandard{
    session_id: string,
    type: typeof MSG_TEXT_TYPE | typeof MSG_IMG_TYPE | typeof MSG_BUSINESS_CARD_TYPE | typeof MSG_VIDEO_TYPE | typeof MSG_FILE_TYPE | typeof MSG_AUDIO_TYPE
    content: string[], 
    metadata?: string, // meta sẽ lưu thông tin thêm của message gốc ví dụ id của msg gốc
    
}