import { model, models, Schema } from 'mongoose';

const audioSchema = new Schema({
    name: String,
    artist: String,
    category: String,
    price: Number,
    details: String,
    production: String,
    thumbnail_url: String,
    song_src_url: String,
});

const Audios = models.audio || model('audio', audioSchema);

export default Audios;
