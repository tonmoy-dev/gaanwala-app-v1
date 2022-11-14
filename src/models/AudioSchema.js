import { model, models, Schema } from 'mongoose';

const audioSchema = new Schema({
    title: String,
    artist_name: String,
    thumbnail: String,
    song_url: String,
});

const Audios = models.audio || model('audio', audioSchema);

export default Audios;