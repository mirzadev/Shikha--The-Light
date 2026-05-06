import Navbar from "../Components/NavbarItems/Navbar";
import Footer from "../Components/FooterItems/Footer";
import ShikhaPhotoGallery from "../Components/Multimedia/PhotoGallery/SikhaPhotoGallery";
// import PhotoGalleryAll from "../Components/Multimedia/PhotoGalleryYearly/PhotoGalleryAll/PhotoGalleryHome";

function PhotoGallery() {
  return (
    <>
      <Navbar />
      <ShikhaPhotoGallery />
      {/* <PhotoGalleryAll /> */}
      <Footer />
    </>
  );
}

export default PhotoGallery;
