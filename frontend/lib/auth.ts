import axios from 'axios';
const adrr="http://192.168.100.18:8000"
export const refresh = async (): Promise<string> => {
    const request_ = await axios.post(
        'http://localhost:8000/refresh',
        {},
        { withCredentials: true }
    );
    const { access_token } = request_.data;
    return access_token;
};
