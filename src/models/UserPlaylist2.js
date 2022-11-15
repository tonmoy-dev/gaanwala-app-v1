import { model, models, Schema } from 'mongoose';

const userPlaylistSchema = new Schema({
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

const UserPlaylist2 = models.userPlaylist || model('userPlaylist', userPlaylistSchema);

export default UserPlaylist2;
