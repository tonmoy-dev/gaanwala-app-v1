import { model, models, Schema } from 'mongoose';

const audioSchema = new Schema({
    url: String,
    title: String,
    thumbnail: String,
});

const Audios = models.audio || model('audio', audioSchema);

export default Audios;