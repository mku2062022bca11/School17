import React, { useState } from 'react';
import { Play, Award, Calendar, Users, Camera, ChevronLeft, ChevronRight, X } from 'lucide-react';

const Gallery = () => {
  const [selectedImage, setSelectedImage] = useState(null);
  const [currentAlbum, setCurrentAlbum] = useState('all');
  const [currentSlide, setCurrentSlide] = useState(0);

  const eventPhotos = [
    {
      id: 1,
      title: 'Annual Science Fair 2024',
      date: '2024-11-15',
      category: 'science',
      image: './Life/LifeImg1.jpeg',
      description: 'Students showcasing innovative science projects and experiments'
    },
    {
      id: 2,
      title: 'Art Exhibition Opening',
      date: '2024-10-20',
      category: 'art',
      image: './Life/LifeImg2.jpeg',
      description: 'Beautiful artwork created by our talented students on display'
    },
    {
      id: 3,
      title: 'Sports Day Championship',
      date: '2024-09-25',
      category: 'sports',
      image: './Life/LifeImg3.jpeg',
      description: 'Annual sports competition with various athletic events'
    },
    {
      id: 4,
      title: 'Cultural Festival Performance',
      date: '2024-08-15',
      category: 'celebrations',
      image: './Life/LifeImg4.jpeg',
      description: 'Traditional dance and music performances by students'
    },
    {
      id: 5,
      title: 'Educational Trip to Museum',
      date: '2024-07-10',
      category: 'trips',
      image: './Life/LifeImg5.jpeg',
      description: 'Learning expedition to the National Science Museum'
    },
    {
      id: 6,
      title: 'Mathematics Olympiad Winners',
      date: '2024-06-30',
      category: 'awards',
      image: './Life/LifeImg6.jpeg',
      description: 'Celebrating our Math Olympiad champions'
    },
    {
      id: 7,
      title: 'Drama Club Performance',
      date: '2024-05-18',
      category: 'celebrations',
      image: './Life/LifeImg7.jpeg',
      description: 'Annual theater performance by the drama club'
    },
    {
      id: 8,
      title: 'Environmental Awareness Drive',
      date: '2024-04-22',
      category: 'science',
      image: './Life/LifeImg8.jpeg',
      description: 'Students participating in Earth Day activities'
    }
  ];

  const albumCategories = [
    { id: 'all', name: 'All Events', icon: '📸', count: eventPhotos.length },
    { id: 'science', name: 'Science Fair', icon: '🔬', count: eventPhotos.filter(p => p.category === 'science').length },
    { id: 'art', name: 'Art Day', icon: '🎨', count: eventPhotos.filter(p => p.category === 'art').length },
    { id: 'trips', name: 'Educational Trips', icon: '🚌', count: eventPhotos.filter(p => p.category === 'trips').length },
    { id: 'celebrations', name: 'Celebrations', icon: '🎉', count: eventPhotos.filter(p => p.category === 'celebrations').length },
    { id: 'sports', name: 'Sports Events', icon: '🏆', count: eventPhotos.filter(p => p.category === 'sports').length },
    { id: 'awards', name: 'Awards', icon: '🥇', count: eventPhotos.filter(p => p.category === 'awards').length }
  ];

  const videoPerformances = [
    {
      id: 1,
      title: 'Annual Day Cultural Program',
      thumbnail: './Life/LifeImg9.jpeg',
      duration: '15:32',
      date: '2024-03-15',
      views: '2.5K'
    },
    {
      id: 2,
      title: 'Science Project Presentations',
      thumbnail: './Life/LifeImg10.jpeg',
      duration: '22:18',
      date: '2024-02-20',
      views: '1.8K'
    },
    {
      id: 3,
      title: 'Music Competition Highlights',
      thumbnail: './Life/LifeImg11.jpeg',
      duration: '12:45',
      date: '2024-01-10',
      views: '3.2K'
    },
    {
      id: 4,
      title: 'Sports Day Best Moments',
      thumbnail: './Life/LifeImg12.jpeg',
      duration: '18:22',
      date: '2023-12-05',
      views: '4.1K'
    }
  ];

  const studentArtwork = [
    {
      id: 1,
      title: 'Nature\'s Beauty',
      artist: 'Arya Sharma - Class VIII',
      medium: 'Watercolor',
      image: './Life/LifeImg13.jpeg'
    },
    {
      id: 2,
      title: 'Dreams of Tomorrow',
      artist: 'Raj Patel - Class VII',
      medium: 'Acrylic Paint',
      image: './Life/LifeImg14.jpeg'
    },
    {
      id: 3,
      title: 'Unity in Diversity',
      artist: 'Priya Singh - Class IX',
      medium: 'Oil Pastel',
      image: './Life/LifeImg15.jpeg'
    },
    {
      id: 4,
      title: 'Modern Abstract',
      artist: 'Rohit Kumar - Class X',
      medium: 'Mixed Media',
      image: './Life/LifeImg16.jpeg'
    }
  ];

  const awardHighlights = [
    {
      id: 1,
      title: 'National Science Olympiad Gold Medal',
      student: 'Arya Sharma',
      class: 'Class XII',
      year: '2024',
      image: './Life/LifeImg17.jpeg'
    },
    {
      id: 2,
      title: 'State Level Math Competition Winner',
      student: 'Raj Patel',
      class: 'Class X',
      year: '2024',
      image: './Life/LifeImg18.jpeg'
    },
    {
      id: 3,
      title: 'Best Speaker - Model UN Conference',
      student: 'Priya Singh',
      class: 'Class XI',
      year: '2024',
      image: './Life/LifeImg19.jpeg'
    },
    {
      id: 4,
      title: 'Inter-School Cricket Championship',
      student: 'Team GreenField',
      class: 'Mixed',
      year: '2024',
      image: './Life/LifeImg20.jpeg'
    }
  ];

  const filteredPhotos = currentAlbum === 'all' 
    ? eventPhotos 
    : eventPhotos.filter(photo => photo.category === currentAlbum);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % awardHighlights.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + awardHighlights.length) % awardHighlights.length);
  };

  return (
    <div className="pt-20">
      {/* Header Section */}
      <section className="py-20 bg-gradient-to-br from-theme-primary/10 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl font-bold text-gray-900 mb-6">Life at GreenField</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Discover the vibrant life at our school through memories captured in every moment. 
            From academic achievements to cultural celebrations, every day brings new stories to tell.
          </p>
        </div>
      </section>

      {/* Album Categories */}
      <section className="py-12 bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="overflow-x-auto scrollbar-hide">
            <div className="flex space-x-4 pb-4">
              {albumCategories.map((category) => (
                <button
                  key={category.id}
                  onClick={() => setCurrentAlbum(category.id)}
                  className={`flex-shrink-0 flex items-center space-x-3 px-6 py-3 rounded-full transition-all duration-300 ${
                    currentAlbum === category.id
                      ? 'bg-theme-primary text-white shadow-lg'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  <span className="text-xl">{category.icon}</span>
                  <span className="font-medium">{category.name}</span>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    currentAlbum === category.id ? 'bg-white/20' : 'bg-gray-200'
                  }`}>
                    {category.count}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Photo Grid */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredPhotos.map((photo, index) => (
              <div
                key={photo.id}
                className="group relative bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2 cursor-pointer"
                onClick={() => setSelectedImage(photo)}
              >
                <div className="relative overflow-hidden">
                  <img
                    src={photo.image}
                    alt={photo.title}
                    className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <div className="absolute bottom-4 left-4 right-4 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 opacity-0 group-hover:opacity-100">
                    <h3 className="text-white font-bold text-lg mb-1">{photo.title}</h3>
                    <p className="text-white/90 text-sm">{photo.description}</p>
                  </div>
                </div>
                <div className="p-4">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600 text-sm flex items-center space-x-1">
                      <Calendar className="w-4 h-4" />
                      <span>{new Date(photo.date).toLocaleDateString()}</span>
                    </span>
                    <div className="w-8 h-8 bg-theme-primary/10 rounded-full flex items-center justify-center group-hover:bg-theme-primary group-hover:text-white transition-colors">
                      <Camera className="w-4 h-4" />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Video Performances */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Performance Videos</h2>
            <p className="text-xl text-gray-600">Watch our students shine in various performances and presentations</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {videoPerformances.map((video) => (
              <div key={video.id} className="group cursor-pointer">
                <div className="relative rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300">
                  <img
                    src={video.thumbnail}
                    alt={video.title}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-black/30 group-hover:bg-black/20 transition-colors duration-300"></div>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-16 h-16 bg-white/20 backdrop-blur rounded-full flex items-center justify-center group-hover:bg-white/30 transition-colors duration-300">
                      <Play className="w-8 h-8 text-white ml-1" />
                    </div>
                  </div>
                  <div className="absolute bottom-4 right-4 bg-black/70 text-white px-2 py-1 rounded text-sm">
                    {video.duration}
                  </div>
                </div>
                <div className="mt-4">
                  <h3 className="font-bold text-gray-900 group-hover:text-theme-primary transition-colors">
                    {video.title}
                  </h3>
                  <div className="flex items-center justify-between mt-2 text-sm text-gray-600">
                    <span>{new Date(video.date).toLocaleDateString()}</span>
                    <span>{video.views} views</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Student Artwork Slider */}
      <section className="py-20 bg-gradient-to-br from-purple-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Student Art Gallery</h2>
            <p className="text-xl text-gray-600">Celebrating creativity and artistic expression of our talented students</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {studentArtwork.map((artwork) => (
              <div key={artwork.id} className="group">
                <div className="relative rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
                  <img
                    src={artwork.image}
                    alt={artwork.title}
                    className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <div className="absolute bottom-4 left-4 right-4 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 opacity-0 group-hover:opacity-100">
                    <h3 className="text-white font-bold mb-1">{artwork.title}</h3>
                    <p className="text-white/90 text-sm">{artwork.artist}</p>
                    <p className="text-white/70 text-xs">{artwork.medium}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Awards Carousel */}
      <section className="py-20 bg-theme-primary text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Award Highlights</h2>
            <p className="text-xl opacity-90">Celebrating our students' outstanding achievements and recognition</p>
          </div>

          <div className="relative">
            <div className="overflow-hidden rounded-2xl">
              <div 
                className="flex transition-transform duration-500 ease-in-out"
                style={{ transform: `translateX(-${currentSlide * 100}%)` }}
              >
                {awardHighlights.map((award) => (
                  <div key={award.id} className="w-full flex-shrink-0">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center bg-white/10 backdrop-blur rounded-2xl p-12">
                      <div>
                        <div className="flex items-center space-x-3 mb-6">
                          <Award className="w-8 h-8 text-yellow-400" />
                          <span className="text-yellow-400 font-medium">{award.year}</span>
                        </div>
                        <h3 className="text-3xl font-bold mb-4">{award.title}</h3>
                        <p className="text-xl mb-2">{award.student}</p>
                        <p className="text-white/80 mb-6">{award.class}</p>
                        <div className="flex items-center space-x-4">
                          <div className="w-12 h-12 bg-yellow-400 rounded-full flex items-center justify-center">
                            <Award className="w-6 h-6 text-yellow-800" />
                          </div>
                          <span className="text-yellow-400 font-medium">Excellence Award Winner</span>
                        </div>
                      </div>
                      <div className="relative">
                        <img 
                          src={award.image} 
                          alt={award.title}
                          className="w-full h-80 object-cover rounded-2xl shadow-2xl"
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Navigation Buttons */}
            <div className="flex justify-center mt-8 space-x-4">
              <button
                onClick={prevSlide}
                className="p-3 bg-white/20 backdrop-blur rounded-full hover:bg-white/30 transition-colors"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
              <button
                onClick={nextSlide}
                className="p-3 bg-white/20 backdrop-blur rounded-full hover:bg-white/30 transition-colors"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </div>

            {/* Indicators */}
            <div className="flex justify-center mt-6 space-x-2">
              {awardHighlights.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentSlide(index)}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    index === currentSlide ? 'bg-white scale-125' : 'bg-white/50'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Image Modal */}
      {selectedImage && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4">
          <div className="relative max-w-4xl w-full">
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute -top-12 right-0 text-white hover:text-gray-300 transition-colors"
            >
              <X className="w-8 h-8" />
            </button>
            <img
              src={selectedImage.image}
              alt={selectedImage.title}
              className="w-full h-auto rounded-2xl shadow-2xl"
            />
            <div className="bg-white p-6 rounded-b-2xl">
              <h3 className="text-2xl font-bold text-gray-900 mb-2">{selectedImage.title}</h3>
              <p className="text-gray-600 mb-4">{selectedImage.description}</p>
              <div className="flex items-center space-x-4 text-sm text-gray-500">
                <span className="flex items-center space-x-1">
                  <Calendar className="w-4 h-4" />
                  <span>{new Date(selectedImage.date).toLocaleDateString()}</span>
                </span>
                <span className="flex items-center space-x-1">
                  <Users className="w-4 h-4" />
                  <span>{selectedImage.category}</span>
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Gallery;