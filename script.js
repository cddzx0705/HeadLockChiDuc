/* ================= ACTIVATE KEY ================= */
async function activateKey(key) {
    try {
        const res = await fetch(SERVER_URL + "checkKey", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                key: key,
                deviceId: deviceId
            })
        });

        const data = await res.json();

        if (data.success) {
            return {
                success: true,
                data: {
                    expiresAt: data.expireAt,
                    serverTime: data.serverTime
                }
            };
        } else {
            return {
                success: false,
                data: {
                    message: data.message || "Key không hợp lệ"
                }
            };
        }

    } catch (err) {
        console.error(err);
        return {
            success: false,
            data: {
                message: "Không kết nối được server"
            }
        };
    }
}