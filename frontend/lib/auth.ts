import axios from 'axios';

export const refresh = async (): Promise<string> => {
    const request_ = await axios.post(
        'http://localhost:8000/refresh',
        {},
        { withCredentials: true }
    );
    const { access_token } = request_.data;
    return access_token;
};
