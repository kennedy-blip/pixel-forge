pub mod pixel_perfect;
pub mod dither_quant;

#[cfg(test)]
mod tests {
 use crate::{pixel_perfect::bresenham_line,dither_quant::bayer_matrix};
 #[test] fn bresenham_golden(){assert_eq!(bresenham_line(0,0,7,3),vec![(0,0),(1,0),(2,1),(3,1),(4,2),(5,2),(6,3),(7,3)]);}
 #[test] fn bayer_four_is_canonical(){assert_eq!(bayer_matrix(4),vec![vec![0,8,2,10],vec![12,4,14,6],vec![3,11,1,9],vec![15,7,13,5]]);}
}
