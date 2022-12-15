import { model, models, Schema } from 'mongoose';

const audioSchema = new Schema({
    song_title: String,
    artist_name: String,
    song_category: String,
    song_cost: Number,
    song_details: String,
    production_name: String,
    thumbnail: String,
    song_url: String,
});

const Audios = models.audio || model('audio', audioSchema);

export default Audios;
