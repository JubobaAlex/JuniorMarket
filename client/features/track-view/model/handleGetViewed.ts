export default async function handleGetViewed(limit:string = '20') {
        try {
            const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/viewed?limit=${limit}` ,{
                credentials:'include',
            })
            if(!response.ok) {
                if (response.status === 401) {
                    throw new Error('UNAUTHORIZED');
                }
                if (response.status >= 500) {
                    throw new Error(`Сервер недоступен (${response.status})`);
                }
                if (response.status >= 400) {
                    throw new Error(`Ошибка запроса (${response.status})`);
                }

                throw new Error('Неизвестная ошибка');
            }

            return response.json()
        }
         catch(err){
            if (err instanceof Error) throw err;
            throw new Error(String(err));
         }
}