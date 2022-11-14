import connectdb from '../../../src/configs/database/conn';
import Audios from '../../../src/models/AudioSchema';

export default async function handler(req, res) {
    connectdb().catch(error => res.json({ error: "Connection Failed...!" }));

	if (req.method === 'GET') {
		const songs = await Audios.find({});
		res.status(200).json(songs);
	}
	if(req.method === 'POST'){
		if (!req.body) return res.status(404).json({ error: "Provide audio info" });
		const {title, artist_name, thumbnail,song_url } = req.body;
		Audios.create({title, artist_name, thumbnail,song_url }, function (err, data) {
			if (err) return res.status(404).json({ err });
			res.status(201).json({ status: true, audio: data });
			
		});
	}
}
  
