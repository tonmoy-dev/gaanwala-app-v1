import { model, models, Schema } from 'mongoose';

const userPlaylistSchema = new Schema({
    _id: Schema.Types.ObjectId,
    email: String,
    songs:[
      {
      _id: String,
      title: String,
      artist_name: String,
      thumbnail: String,
      song_url: String,
    }
  ]
});

const UserPlaylist = models.userPlaylist || model('userPlaylist', userPlaylistSchema);

export default UserPlaylist;
