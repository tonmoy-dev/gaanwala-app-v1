import connectdb from '../../src/configs/database/conn';
import UserPlaylist from '../../src/models/UserPlaylist';
import UserPlaylist2 from '../../src/models/UserPlaylist2';

 
export default async function handler(req, res) {
    connectdb().catch(error => res.json({ error: "Connection Failed...!" }));

	if (req.method === 'GET') {
		const songsPlaylist = await UserPlaylist.findOne({ "email": req.query.email }).exec();
		res.status(200).json(songsPlaylist);
	}

	if(req.method === 'POST'){
		if (!req.body) return res.status(404).json({ error: "" });
		
		const {email,songs } = req.body;
		const playlist = UserPlaylist2.create({ email, songs });
		res.status(200).json(playlist);
	}
	if(req.method === 'PUT'){
		if (!req.body) return res.status(404).json({ error: "" });
		const updated = await UserPlaylist.findOneAndUpdate(req.body.email, req.body, { new: true });
		res.status(200).json(updated);
	}
}
